'use client';

import React, { useState } from 'react';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export type CertificateProfileInitial = {
  fullName: string | null;
  country: string | null;
  licenceType: string | null;
  licenceNumber: string | null;
  employer: string | null;
};

const blank = (v: string | null | undefined) => v ?? '';

/**
 * Perfil que alimenta o certificado (Fase 1 FAA + extensão, decisão
 * do proprietário 16/dez/2026 21:13 CST — "os dois"): nome legal
 * completo (o nome impresso nos certificados) + país, tipo/número de
 * licença e empregador, todos opcionais e declarados pelo próprio
 * aluno, sem verificação da casa. Grava tudo de uma vez via
 * PATCH /api/me/profile. Se as colunas ainda não existirem em
 * produção, a API responde 503 e mostramos o erro — nunca fingimos
 * que gravou. Estes dados só vivem aqui e no certificado do aluno;
 * nada é público.
 */
export default function CertificateProfileFields({
  initial,
}: {
  initial: CertificateProfileInitial;
}) {
  const { t } = useLang();
  const [fullName, setFullName] = useState(blank(initial.fullName));
  const [country, setCountry] = useState(blank(initial.country));
  const [licenceType, setLicenceType] = useState(blank(initial.licenceType));
  const [licenceNumber, setLicenceNumber] = useState(blank(initial.licenceNumber));
  const [employer, setEmployer] = useState(blank(initial.employer));
  const [saved, setSaved] = useState({
    fullName: blank(initial.fullName),
    country: blank(initial.country),
    licenceType: blank(initial.licenceType),
    licenceNumber: blank(initial.licenceNumber),
    employer: blank(initial.employer),
  });
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const dirty =
    fullName.trim() !== saved.fullName.trim() ||
    country.trim() !== saved.country.trim() ||
    licenceType.trim() !== saved.licenceType.trim() ||
    licenceNumber.trim() !== saved.licenceNumber.trim() ||
    employer.trim() !== saved.employer.trim();

  async function save() {
    setState('saving');
    try {
      const res = await fetch('/api/me/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          country: country.trim(),
          licenceType: licenceType.trim(),
          licenceNumber: licenceNumber.trim(),
          employer: employer.trim(),
        }),
      });
      if (!res.ok) throw new Error('save failed');
      const data = (await res.json().catch(() => null)) as {
        user?: Partial<CertificateProfileInitial>;
      } | null;
      const u = data?.user;
      const confirmed = {
        fullName: blank(u?.fullName ?? fullName.trim()),
        country: blank(u?.country ?? country.trim()),
        licenceType: blank(u?.licenceType ?? licenceType.trim()),
        licenceNumber: blank(u?.licenceNumber ?? licenceNumber.trim()),
        employer: blank(u?.employer ?? employer.trim()),
      };
      setSaved(confirmed);
      setFullName(confirmed.fullName);
      setCountry(confirmed.country);
      setLicenceType(confirmed.licenceType);
      setLicenceNumber(confirmed.licenceNumber);
      setEmployer(confirmed.employer);
      setState('saved');
    } catch {
      setState('error');
    }
  }

  const labelCls = 'text-xs font-semibold text-[#0b1e3a]';
  const optional = <span className="font-normal text-[#64748b]"> {t('auOptional')}</span>;

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="legal-name" className={labelCls}>
          {t('certLegalName')}
        </label>
        <Input
          id="legal-name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setState('idle');
          }}
          maxLength={120}
          className="max-w-sm border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
          autoComplete="name"
        />
        <p className="text-xs text-[#64748b]">{t('certLegalNameHint')}</p>
      </div>

      <div className="space-y-2">
        <p className={labelCls}>{t('certDetailsTitle')}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="profile-country" className="text-xs text-[#64748b]">
              {t('certCountry')}
              {optional}
            </label>
            <Input
              id="profile-country"
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setState('idle');
              }}
              maxLength={80}
              className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
              autoComplete="country-name"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="profile-employer" className="text-xs text-[#64748b]">
              {t('certEmployer')}
              {optional}
            </label>
            <Input
              id="profile-employer"
              value={employer}
              onChange={(e) => {
                setEmployer(e.target.value);
                setState('idle');
              }}
              maxLength={120}
              className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
              autoComplete="organization"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="profile-licence-type" className="text-xs text-[#64748b]">
              {t('certLicenceType')}
              {optional}
            </label>
            <Input
              id="profile-licence-type"
              value={licenceType}
              onChange={(e) => {
                setLicenceType(e.target.value);
                setState('idle');
              }}
              maxLength={40}
              className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
              placeholder="AME M2"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="profile-licence-number" className="text-xs text-[#64748b]">
              {t('certLicenceNumber')}
              {optional}
            </label>
            <Input
              id="profile-licence-number"
              value={licenceNumber}
              onChange={(e) => {
                setLicenceNumber(e.target.value);
                setState('idle');
              }}
              maxLength={60}
              className="border-[#d7dee8] focus-visible:border-amber-500 focus-visible:ring-amber-500/30"
            />
          </div>
        </div>
        <p className="text-xs text-[#64748b]">{t('certDetailsHint')}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          disabled={!dirty || state === 'saving'}
          onClick={save}
          className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
        >
          {t('certSave')}
        </Button>
        {state === 'saved' && (
          <span className="text-xs font-medium text-emerald-700">{t('certSaved')}</span>
        )}
        {state === 'error' && (
          <span className="text-xs font-medium text-red-700">{t('certSaveError')}</span>
        )}
      </div>
    </div>
  );
}
