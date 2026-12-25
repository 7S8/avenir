-- AVENIR accounts and profiles.
-- Every rule about who may see or change what is enforced here, in the database, not in the browser.

/* ---------- Tables ---------- */

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  -- the same value as id for a person; empty for the official AVENIR account, which nobody can sign in to
  user_id uuid unique references auth.users (id) on delete cascade,
  is_official boolean not null default false,
  status text not null default 'active' check (status in ('active', 'hidden')), -- the team can hide a profile
  username text unique check (username ~ '^[a-z0-9_]{3,20}$'),
  display_name text check (char_length(display_name) between 1 and 60),
  bio text not null default '' check (char_length(bio) <= 160),
  country text not null default '' check (char_length(country) <= 60),
  city text not null default '' check (char_length(city) <= 60),
  about text not null default '' check (char_length(about) <= 1000),
  interests text[] not null default '{}' check (cardinality(interests) <= 12 and char_length(array_to_string(interests, ',')) <= 500),
  education text not null default '' check (char_length(education) <= 500),
  skills text[] not null default '{}' check (cardinality(skills) <= 20 and char_length(array_to_string(skills, ',')) <= 800),
  languages text[] not null default '{}' check (cardinality(languages) <= 12 and char_length(array_to_string(languages, ',')) <= 500),
  experience text not null default '' check (char_length(experience) <= 1500),
  projects text not null default '' check (char_length(projects) <= 1500),
  achievements text not null default '' check (char_length(achievements) <= 1500),
  -- private: only the owner; members: people with an account; public: anyone with the link
  visibility text not null default 'private' check (visibility in ('private', 'members', 'public')),
  -- parts that stay private even when the profile is open
  hidden text[] not null default '{}' check (hidden <@ array['place', 'about', 'interests', 'education', 'skills', 'languages', 'experience', 'projects', 'achievements']),
  terms_version text,
  terms_accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (is_official or user_id = id),
  check (not is_official or user_id is null)
);
create unique index one_official_account on public.profiles (is_official) where is_official;

create table public.follows (
  follower_id uuid not null references public.profiles (id) on delete cascade,
  followed_id uuid not null references public.profiles (id) on delete cascade,
  is_system_follow boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (follower_id, followed_id),
  check (follower_id <> followed_id)
);
create index follows_followed on public.follows (followed_id);

create table public.saved_opportunities (
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  opportunity_id text not null check (char_length(opportunity_id) between 1 and 80),
  created_at timestamptz not null default now(),
  primary key (user_id, opportunity_id)
);

create table public.application_tracker (
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  opportunity_id text not null check (char_length(opportunity_id) between 1 and 80),
  status text check (status in ('interested', 'planning', 'applied', 'completed', 'dropped')),
  personal_note text not null default '' check (char_length(personal_note) <= 500),
  updated_at timestamptz not null default now(),
  primary key (user_id, opportunity_id)
);

insert into public.profiles (is_official, username, display_name, bio, visibility)
values (true, 'avenir', 'AVENIR Official', 'Platform updates from the AVENIR team.', 'public');

/* ---------- What happens by itself ---------- */

-- a new account gets an empty private profile and follows AVENIR Official
create function public.on_new_account() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, user_id, terms_version, terms_accepted_at)
  values (new.id, new.id, left(new.raw_user_meta_data ->> 'terms', 20), case when new.raw_user_meta_data ? 'terms' then now() end);
  insert into public.follows (follower_id, followed_id, is_system_follow)
  select new.id, id, true from public.profiles where is_official;
  return new;
end $$;
create trigger on_new_account after insert on auth.users for each row execute function public.on_new_account();

-- nobody can pose as the team, also not with look-alike Cyrillic letters or digits
create function public.check_profile() returns trigger
language plpgsql set search_path = '' as $$
declare
  written text := regexp_replace(lower(coalesce(new.display_name, '')), '[^a-zа-яёіѵ0-9]', '', 'g');
  latin text := translate(written, 'аеорсухіѵ013', 'aeopcyxivoie');
begin
  new.updated_at := now();
  if new.is_official then return new; end if;
  new.display_name := nullif(btrim(new.display_name), '');
  if new.username ~ 'av[e3]n[i1l]r' or new.username in ('admin', 'administrator', 'moderator', 'support', 'help', 'official', 'team', 'space', 'pulse', 'vision')
    or latin = 'avenir'
    or (latin ~ 'avenir' or written ~ 'авенир') and written ~ '(official|team|support|admin|space|pulse|vision|офиц|команда|поддержка|админ)' then
    raise exception 'This name is reserved' using errcode = 'P0001', hint = 'reserved';
  end if;
  if tg_op = 'UPDATE' and old.username is not null and (new.username is null or new.display_name is null) then
    raise exception 'A name and a username are required' using errcode = 'P0001', hint = 'required';
  end if;
  return new;
end $$;
create trigger check_profile before insert or update on public.profiles for each row execute function public.check_profile();

create function public.touch() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at := now(); return new; end $$;
create trigger touch before update on public.application_tracker for each row execute function public.touch();

/* ---------- Access rules ---------- */

alter table public.profiles enable row level security;
alter table public.follows enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.application_tracker enable row level security;

revoke all on public.profiles, public.follows, public.saved_opportunities, public.application_tracker from anon, authenticated;

-- a person reads only their own row directly; other profiles come through view_profile(), without the private parts
grant select on public.profiles to authenticated;
grant update (username, display_name, bio, country, city, about, interests, education, skills, languages, experience, projects, achievements, visibility, hidden)
  on public.profiles to authenticated;
create policy "own profile: read" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "own profile: change" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- nobody writes to follows from the browser yet, so the follow of AVENIR Official cannot be removed
grant select on public.follows to authenticated;
create policy "own follows: read" on public.follows for select to authenticated using (follower_id = (select auth.uid()));

grant select, insert, delete on public.saved_opportunities to authenticated;
create policy "own saved items" on public.saved_opportunities for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

grant select, insert, update, delete on public.application_tracker to authenticated;
create policy "own tracker" on public.application_tracker for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

/* ---------- Functions for the website ---------- */

-- a profile as other people see it: nothing if it is private, never the email, the place of the hidden parts is empty
create function public.view_profile(name text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('username', p.username, 'display_name', p.display_name, 'is_official', p.is_official, 'bio', p.bio)
    || coalesce((
      select jsonb_object_agg(f.key, f.value)
      from jsonb_each(to_jsonb(p)) f
      where f.key in ('country', 'city', 'about', 'interests', 'education', 'skills', 'languages', 'experience', 'projects', 'achievements')
        and not (case when f.key in ('country', 'city') then 'place' else f.key end = any (p.hidden))
    ), '{}'::jsonb)
  from public.profiles p
  where p.username = lower(name) and p.status = 'active' and p.display_name is not null
    and (p.visibility = 'public' or p.visibility = 'members' and (select auth.uid()) is not null);
$$;

-- the people a person follows, for their own page
create function public.my_following() returns table (username text, display_name text, is_official boolean, is_system_follow boolean)
language sql stable security definer set search_path = '' as $$
  select p.username, p.display_name, p.is_official, f.is_system_follow
  from public.follows f join public.profiles p on p.id = f.followed_id
  where f.follower_id = (select auth.uid())
  order by f.is_system_follow desc, f.created_at;
$$;

-- everything AVENIR stores about the person who asks
create function public.export_my_data() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'account', (select jsonb_build_object('email', u.email, 'created_at', u.created_at, 'last_sign_in_at', u.last_sign_in_at) from auth.users u where u.id = (select auth.uid())),
    'profile', (select to_jsonb(p) - 'id' - 'user_id' - 'is_official' from public.profiles p where p.id = (select auth.uid())),
    'following', (select coalesce(jsonb_agg(f), '[]') from public.my_following() f),
    'saved_opportunities', (select coalesce(jsonb_agg(to_jsonb(s) - 'user_id'), '[]') from public.saved_opportunities s where s.user_id = (select auth.uid())),
    'application_tracker', (select coalesce(jsonb_agg(to_jsonb(a) - 'user_id'), '[]') from public.application_tracker a where a.user_id = (select auth.uid()))
  ) where (select auth.uid()) is not null;
$$;

-- removes the account and, with it, everything above. Works only for 10 minutes after signing in with the password.
create function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Sign in first' using errcode = '42501'; end if;
  if not exists (select 1 from auth.users where id = auth.uid() and last_sign_in_at > now() - interval '10 minutes') then
    raise exception 'Enter the password again' using errcode = 'P0001', hint = 'reauthenticate';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.on_new_account(), public.check_profile(), public.touch(),
  public.view_profile(text), public.my_following(), public.export_my_data(), public.delete_my_account() from public, anon, authenticated;
grant execute on function public.view_profile(text) to anon, authenticated;
grant execute on function public.my_following(), public.export_my_data(), public.delete_my_account() to authenticated;
