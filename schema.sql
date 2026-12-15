begin;
create schema if not exists print_private;
revoke all on schema print_private from public,anon,authenticated;
create table if not exists print_private.totals (
 singleton boolean primary key default true check(singleton),
 downloads bigint not null default 0,
 saved_sheets bigint not null default 0
);
alter table print_private.totals enable row level security;
revoke all on print_private.totals from public,anon,authenticated;
create or replace function public.record_print(saved integer) returns void
language plpgsql security definer set search_path='' as $$
begin
 if saved is null or saved not between 1 and 49 then raise exception 'Invalid count'; end if;
 insert into print_private.totals as t(downloads,saved_sheets) values(1,saved)
 on conflict(singleton) do update set downloads=t.downloads+1,saved_sheets=t.saved_sheets+excluded.saved_sheets;
end;
$$;
revoke all on function public.record_print(integer) from public,anon,authenticated;
grant execute on function public.record_print(integer) to anon;
commit;
