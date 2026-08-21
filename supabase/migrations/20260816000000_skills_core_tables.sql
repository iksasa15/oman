-- Local copy of remote migration: skills_core_tables
-- Applied on project majan-ai (mzhkdvjhfsmszopmclot)

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.tenders (
  id bigint generated always as identity primary key,
  external_id text unique,
  title text not null,
  authority text,
  platform text,
  city text,
  category text,
  grade_min smallint,
  grade_max smallint,
  value_omr numeric(14,3),
  deadline date,
  duration_months smallint,
  bond_percent numeric(5,2),
  status text not null default 'new',
  icv_required numeric(5,2),
  required_materials jsonb not null default '[]'::jsonb,
  summary text[] not null default '{}',
  conditions text[] not null default '{}',
  source_text text,
  extracted_json jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tenders_status_check
    check (status in ('new', 'fit', 'unfit', 'sent'))
);

create table if not exists public.material_invoices (
  id bigint generated always as identity primary key,
  invoice_no text not null,
  vendor text not null,
  item text not null,
  invoice_qty numeric(12,3) not null,
  invoice_unit_price numeric(12,3) not null,
  po_no text,
  po_qty numeric(12,3),
  po_unit_price numeric(12,3),
  grn_no text,
  grn_qty numeric(12,3),
  match_kind text not null default 'pending',
  note text,
  file_name text,
  created_at timestamptz not null default now(),
  constraint material_invoices_match_kind_check
    check (match_kind in ('pending', 'ok', 'price', 'qty'))
);

create table if not exists public.supplier_icv (
  id bigint generated always as identity primary key,
  name text not null,
  type text not null,
  city text,
  category text,
  local boolean not null default true,
  sme boolean not null default false,
  icv_certified boolean not null default false,
  icv_score numeric(5,2) not null default 0,
  oman_workforce numeric(5,2) not null default 0,
  certificate_id text,
  spend_omr numeric(14,3) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint supplier_icv_type_check
    check (type in ('مواد', 'باطن'))
);
