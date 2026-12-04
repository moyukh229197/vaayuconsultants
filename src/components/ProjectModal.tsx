import { useEffect, useRef } from 'react';
import { Building2, CheckCircle2, MapPin, X } from 'lucide-react';
import type { ProjectItem } from '../data/consultancyData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="vaayu-dialog w-full"
    >
      {project && (
        <div className="relative max-h-[88dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
          <div className="pointer-events-none sticky top-0 z-30 flex justify-end p-3 -mb-14">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project case study"
              className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-amber-500 hover:text-slate-950"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative aspect-[16/8] w-full overflow-hidden bg-slate-900">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-amber-500 px-3 py-1 font-mono text-xs font-semibold text-slate-950">
                  {project.sectorLabel}
                </span>
                <span className="rounded-full border border-white/25 bg-slate-900/75 px-3 py-1 font-mono text-xs text-slate-200 backdrop-blur-md">
                  {project.status} • {project.year}
                </span>
              </div>
              <h2
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {project.title}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                  Location
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <MapPin className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  {project.location}, {project.country}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                  {project.keyMetricLabel}
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {project.keyMetricValue}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                  Client / Mandate
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <Building2 className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  {project.role}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Project Overview
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{project.summary}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-amber-800 uppercase">
                    Engineering Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.challenge}</p>
                </div>
                <div className="rounded-xl border border-sky-200/80 bg-sky-50/50 p-4">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-sky-800 uppercase">
                    Vaayu Design Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.solution}</p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Design Codes &amp; Standards Applied
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.standards.map((std) => (
                    <span
                      key={std}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
