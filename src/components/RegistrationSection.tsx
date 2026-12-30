import { useEffect, useState, type FormEvent } from 'react';
import {
  AtSign,
  CheckCircle2,
  FileCheck2,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  DEPARTMENT_OVERVIEWS,
  INTERNSHIP_POSITIONS,
  PROGRAM_CONFIG,
} from '../data/internshipData';

interface RegistrationSectionProps {
  selectedPositionId: string;
  onChangePosition: (positionId: string) => void;
}

interface FormValues {
  fullName: string;
  email: string;
  whatsapp: string;
  institution: string;
  semesterOrStatus: string;
  positionId: string;
  workPreference:
    | 'WFH Fleksibel (Sambil Sekolah/Kuliah)'
    | 'WFH Penuh (Gap Year / Fresh Grad)';
  cvUrl: string;
  portfolioUrl: string;
  motivation: string;
  agreed: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  institution?: string;
  positionId?: string;
  cvUrl?: string;
  portfolioUrl?: string;
  motivation?: string;
  agreed?: string;
}

interface SubmittedReceipt {
  registrationCode: string;
  fullName: string;
  email: string;
  positionTitle: string;
  workPreference: string;
  submittedAt: string;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const INPUT_CLASS =
  'mt-1.5 w-full rounded-xl border border-white/12 bg-[#05070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#2DC3E4] focus:ring-2 focus:ring-[#2DC3E4]/20 focus:outline-none';

export function RegistrationSection({
  selectedPositionId,
  onChangePosition,
}: RegistrationSectionProps) {
  const [form, setForm] = useState<FormValues>({
    fullName: '',
    email: '',
    whatsapp: '',
    institution: '',
    semesterOrStatus: 'Mahasiswa (D1–D4 / S1 / S2)',
    positionId: selectedPositionId || INTERNSHIP_POSITIONS[0].id,
    workPreference: 'WFH Fleksibel (Sambil Sekolah/Kuliah)',
    cvUrl: '',
    portfolioUrl: '',
    motivation: '',
    agreed: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (selectedPositionId) {
      setForm((prev) => ({ ...prev, positionId: selectedPositionId }));
      setReceipt(null);
    }
  }, [selectedPositionId]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Masukkan nama lengkap minimal 3 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }
    if (form.whatsapp.replace(/\D/g, '').length < 9) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp aktif (minimal 9 digit).';
    }
    if (form.institution.trim().length < 3) {
      nextErrors.institution = 'Isi nama universitas atau institusi asal.';
    }
    if (!form.positionId) {
      nextErrors.positionId = 'Pilih salah satu posisi magang.';
    }
    if (!isValidHttpUrl(form.cvUrl)) {
      nextErrors.cvUrl =
        'Masukkan tautan CV yang valid (diawali https:// atau http://).';
    }
    if (form.portfolioUrl.trim() && !isValidHttpUrl(form.portfolioUrl)) {
      nextErrors.portfolioUrl =
        'Tautan portofolio harus diawali https:// atau http://.';
    }
    if (form.motivation.trim().length < 30) {
      nextErrors.motivation =
        'Ceritakan motivasi singkatmu minimal 30 karakter.';
    }
    if (!form.agreed) {
      nextErrors.agreed =
        'Centang persetujuan untuk mengirimkan lamaran magang.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const matchedPosition = INTERNSHIP_POSITIONS.find(
        (p) => p.id === form.positionId
      );
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      setReceipt({
        registrationCode: `YGV-2027-${randomSuffix}`,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        positionTitle: matchedPosition?.title ?? 'Internship Applicant',
        workPreference: form.workPreference,
        submittedAt: new Intl.DateTimeFormat('id-ID', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }).format(new Date()),
      });
      setIsSubmitting(false);
    }, 450);
  };

  const handleReset = () => {
    setReceipt(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      whatsapp: '',
      institution: '',
      cvUrl: '',
      portfolioUrl: '',
      motivation: '',
      agreed: false,
    }));
  };

  return (
    <section
      id="daftar"
      className="relative overflow-hidden bg-[#070B12] pt-10 pb-16 sm:pt-12 sm:pb-22"
    >
      {/* Subtle YouthGrowth Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#145BAB]/16 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-[320px] w-[320px] rounded-full bg-[#418D4D]/14 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left CTA Pitch & Checklist */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#80CA69]/35 bg-[#042F1E]/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#88CF71]">
              Pendaftaran {PROGRAM_CONFIG.programName}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Siap bergabung dengan{' '}
              <span className="text-gradient-gb">
                {PROGRAM_CONFIG.brandName}?
              </span>
            </h2>
            <p className="mt-4 text-justify text-sm leading-relaxed text-slate-300 sm:text-base">
              Daftarkan dirimu untuk program magang{' '}
              <strong className="font-semibold text-white">
                {PROGRAM_CONFIG.programName} ({PROGRAM_CONFIG.durationLabel},
                100% WFH)
              </strong>
              . Terbuka untuk seluruh pelajar, gap year, mahasiswa, hingga fresh
              graduate di Indonesia.
            </p>

            {/* Quick Checklist */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B1019] p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <FileCheck2 className="h-4 w-4 text-[#2DC3E4]" />
                Checklist Sebelum Mengirim:
              </h3>
              <ul className="mt-4 space-y-3 text-justify text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#88CF71]" />
                  <span>
                    Link CV PDF sudah diatur aksesnya menjadi{' '}
                    <strong className="font-semibold text-white">
                      Anyone with the link can view
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#88CF71]" />
                  <span>
                    Sertakan link GitHub, Figma, Behance, atau portofolio karya
                    jika melamar peran teknis/desain.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#88CF71]" />
                  <span>
                    Pastikan email dan nomor WhatsApp aktif untuk pengumuman
                    Announcement (Stage 1), jadwal Interview, hingga Final
                    Announcement.
                  </span>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#2DC3E4]" />
                <span>{PROGRAM_CONFIG.contactEmail}</span>
              </div>
              <div className="flex items-center gap-3">
                <AtSign className="h-4 w-4 text-[#88CF71]" />
                <span>
                  Instagram {PROGRAM_CONFIG.instagramHandle} &bull; LinkedIn{' '}
                  {PROGRAM_CONFIG.linkedinName}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#2DC3E4]" />
                <span>{PROGRAM_CONFIG.officeLocation}</span>
              </div>
            </div>
          </div>

          {/* Right Form or Confirmation Receipt */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B1019] shadow-2xl shadow-black/50">
              {/* Top YouthGrowth Brand Gradient Line */}
              <div className="h-1 w-full bg-gradient-to-r from-[#88CF71] via-[#00DFFF] to-[#145BAB]" />

              <div className="p-6 sm:p-8">
                {receipt ? (
                  <div className="space-y-6 py-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#80CA69]/35 bg-[#042F1E]/75 text-[#88CF71]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#88CF71]">
                        Lamaran Terkirim
                      </span>
                      <h3 className="mt-1 text-2xl font-bold text-white">
                        Terima kasih, {receipt.fullName}!
                      </h3>
                      <p className="mt-2 text-justify text-sm leading-relaxed text-slate-300">
                        Data lamaranmu telah tercatat di sistem demo formulir.
                        Pada implementasi produksi, detail ini langsung dikirim
                        ke tim rekrutmen dan salinannya masuk ke{' '}
                        <strong className="font-semibold text-white">
                          {receipt.email}
                        </strong>
                        .
                      </p>
                    </div>

                    <dl className="grid gap-4 rounded-2xl border border-white/10 bg-[#05070B] p-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-400">Kode Registrasi</dt>
                        <dd className="mt-0.5 font-mono font-bold text-[#88CF71]">
                          {receipt.registrationCode}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-400">Posisi Dilamar</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          {receipt.positionTitle}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-400">
                          Preferensi Kerja
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#2DC3E4]">
                          {receipt.workPreference}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-400">Waktu Kirim</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          {receipt.submittedAt}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <RotateCcw className="h-4 w-4 text-[#2DC3E4]" />
                      Kirim Pendaftaran Lain
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="border-b border-white/10 pb-4">
                      <h3 className="text-lg font-bold text-white">
                        Formulir Pendaftaran Magang
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Kolom bertanda (*) wajib diisi.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Nama Lengkap *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          placeholder="Mis. Budi Santoso"
                          value={form.fullName}
                          onChange={(e) =>
                            setForm({ ...form, fullName: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Email Aktif *
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="nama@universitas.ac.id"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="whatsapp"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Nomor WhatsApp *
                        </label>
                        <input
                          id="whatsapp"
                          type="tel"
                          placeholder="081234567890"
                          value={form.whatsapp}
                          onChange={(e) =>
                            setForm({ ...form, whatsapp: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                        {errors.whatsapp && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.whatsapp}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="institution"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Universitas / Institusi &amp; Jurusan *
                        </label>
                        <input
                          id="institution"
                          type="text"
                          placeholder="Mis. Teknik Informatika, UGM"
                          value={form.institution}
                          onChange={(e) =>
                            setForm({ ...form, institution: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                        {errors.institution && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.institution}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="positionId"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Posisi yang Dilamar *
                        </label>
                        <select
                          id="positionId"
                          value={form.positionId}
                          onChange={(e) => {
                            setForm({ ...form, positionId: e.target.value });
                            onChangePosition(e.target.value);
                          }}
                          className={INPUT_CLASS}
                        >
                          {Object.values(DEPARTMENT_OVERVIEWS).map((dept) => (
                            <optgroup key={dept.track} label={dept.label}>
                              {INTERNSHIP_POSITIONS.filter(
                                (p) => p.track === dept.track
                              ).map((pos) => (
                                <option key={pos.id} value={pos.id}>
                                  {pos.title}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        {errors.positionId && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.positionId}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="semesterOrStatus"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Status Pendidikan Saat Ini *
                        </label>
                        <select
                          id="semesterOrStatus"
                          value={form.semesterOrStatus}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              semesterOrStatus: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="Pelajar SMA / SMK / MA">
                            Pelajar SMA / SMK / MA
                          </option>
                          <option value="Gap Year">Gap Year</option>
                          <option value="Mahasiswa (D1–D4 / S1 / S2)">
                            Mahasiswa (D1–D4 / S1 / S2)
                          </option>
                          <option value="Fresh Graduate">Fresh Graduate</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-slate-200">
                        Kesiapan Waktu Magang (100% WFH) *
                      </span>
                      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {(
                          [
                            'WFH Fleksibel (Sambil Sekolah/Kuliah)',
                            'WFH Penuh (Gap Year / Fresh Grad)',
                          ] as const
                        ).map((mode) => {
                          const active = form.workPreference === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() =>
                                setForm({ ...form, workPreference: mode })
                              }
                              className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                                active
                                  ? 'border-[#80CA69]/60 bg-gradient-to-r from-[#042F1E]/75 to-[#073C8A]/65 text-white shadow-inner'
                                  : 'border-white/12 bg-[#05070B] text-slate-400 hover:border-white/25 hover:text-slate-200'
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cvUrl"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Tautan CV / Resume (URL) *
                        </label>
                        <input
                          id="cvUrl"
                          type="url"
                          placeholder="https://drive.google.com/..."
                          value={form.cvUrl}
                          onChange={(e) =>
                            setForm({ ...form, cvUrl: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                        {errors.cvUrl && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.cvUrl}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="portfolioUrl"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Tautan Portofolio / GitHub{' '}
                          <span className="font-normal text-slate-400">
                            (opsional)
                          </span>
                        </label>
                        <input
                          id="portfolioUrl"
                          type="url"
                          placeholder="https://github.com/username"
                          value={form.portfolioUrl}
                          onChange={(e) =>
                            setForm({ ...form, portfolioUrl: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                        {errors.portfolioUrl && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.portfolioUrl}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="motivation"
                          className="block text-xs font-semibold text-slate-200"
                        >
                          Ceritakan singkat mengapa kamu tertarik posisi ini *
                        </label>
                        <span className="font-mono text-[11px] text-slate-400">
                          {form.motivation.length} karakter
                        </span>
                      </div>
                      <textarea
                        id="motivation"
                        rows={3}
                        placeholder="Sebutkan proyek yang paling kamu banggakan atau hal yang ingin kamu pelajari selama magang..."
                        value={form.motivation}
                        onChange={(e) =>
                          setForm({ ...form, motivation: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                      {errors.motivation && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.motivation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                        <input
                          type="checkbox"
                          checked={form.agreed}
                          onChange={(e) =>
                            setForm({ ...form, agreed: e.target.checked })
                          }
                          className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#05070B] text-[#80CA69] focus:ring-[#2DC3E4]"
                        />
                        <span>
                          Saya menyatakan informasi di atas benar dan bersedia
                          mengikuti seluruh tahapan seleksi{' '}
                          {PROGRAM_CONFIG.programName}.
                        </span>
                      </label>
                      {errors.agreed && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.agreed}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#80CA69] px-6 py-3.5 text-sm font-bold text-[#030A06] shadow-[0_0_28px_-5px_rgba(128,202,105,0.45)] transition-all hover:bg-[#88CF71] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Mengirim Lamaran...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Kirim Pendaftaran Magang
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
