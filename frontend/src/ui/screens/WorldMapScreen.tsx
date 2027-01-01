import { useEffect, useState } from "react";

export type WorldMapRegionStatus = "available" | "locked";
export type WorldMapStageStatus = "available" | "completed" | "locked";
export type WorldMapStageKind = "normal" | "boss";
export type WorldMapPosition = "west" | "center" | "east";

/**
 * The UI receives progression from the game layer.
 * It never decides whether a region or stage should be unlocked.
 */
export interface WorldMapStage {
  id: string;
  number: number;
  title: string;
  kind: WorldMapStageKind;
  status: WorldMapStageStatus;
  description?: string;
}

export interface WorldMapRegion {
  id: string;
  name: string;
  description: string;
  guardianName: string;
  order: number;
  position: WorldMapPosition;
  status: WorldMapRegionStatus;
  stages: WorldMapStage[];
}

export interface WorldMapScreenProps {
  regions: WorldMapRegion[];
  onBack: () => void;
  onEnterStage: (regionId: string, stageId: string) => void;
}

function statusLabel(status: WorldMapStageStatus) {
  if (status === "completed") return "تکمیل‌شده";
  if (status === "available") return "آماده ورود";
  return "قفل";
}

function stageIcon(stage: WorldMapStage) {
  if (stage.kind === "boss") return "✦";
  if (stage.status === "completed") return "✓";
  if (stage.status === "locked") return "⌑";
  return String(stage.number).padStart(2, "0");
}

export function WorldMapScreen({
  regions,
  onBack,
  onEnterStage,
}: WorldMapScreenProps) {
  const firstAvailableRegion =
    regions.find((region) => region.status === "available") ?? regions[0];

  const [selectedRegionId, setSelectedRegionId] = useState(
    firstAvailableRegion?.id ?? "",
  );
  const [selectedStageId, setSelectedStageId] = useState(
    firstAvailableRegion?.stages.find((stage) => stage.status !== "locked")?.id ?? "",
  );

  const selectedRegion =
    regions.find((region) => region.id === selectedRegionId) ?? firstAvailableRegion;

  const selectedStage =
    selectedRegion?.stages.find((stage) => stage.id === selectedStageId) ?? null;

  useEffect(() => {
    if (!regions.length) {
      setSelectedRegionId("");
      setSelectedStageId("");
      return;
    }

    const currentRegion = regions.find((region) => region.id === selectedRegionId);
    if (!currentRegion) {
      const fallback =
        regions.find((region) => region.status === "available") ?? regions[0];
      setSelectedRegionId(fallback.id);
      setSelectedStageId(
        fallback.stages.find((stage) => stage.status !== "locked")?.id ?? "",
      );
      return;
    }

    const selectedStageIsEnterable = currentRegion.stages.some(
      (stage) => stage.id === selectedStageId && stage.status !== "locked",
    );

    if (!selectedStageIsEnterable) {
      setSelectedStageId(
        currentRegion.stages.find((stage) => stage.status !== "locked")?.id ?? "",
      );
    }
  }, [regions, selectedRegionId, selectedStageId]);

  const handleRegionSelect = (region: WorldMapRegion) => {
    if (region.status === "locked") return;

    setSelectedRegionId(region.id);
    setSelectedStageId(
      region.stages.find((stage) => stage.status !== "locked")?.id ?? "",
    );
  };

  const handleEnterStage = () => {
    if (
      !selectedRegion ||
      !selectedStage ||
      selectedRegion.status === "locked" ||
      selectedStage.status === "locked"
    ) {
      return;
    }

    onEnterStage(selectedRegion.id, selectedStage.id);
  };

  const enterableStages =
    selectedRegion?.stages.filter((stage) => stage.status !== "locked").length ?? 0;

  return (
    <main className="world-map-page" dir="rtl">
      <div className="world-map-ambient world-map-ambient-one" aria-hidden="true" />
      <div className="world-map-ambient world-map-ambient-two" aria-hidden="true" />

      <header className="world-map-topbar">
        <button type="button" className="world-map-back" onClick={onBack}>
          <span aria-hidden="true">→</span>
          بازگشت
        </button>

        <div className="world-map-brand">
          <span className="world-map-brand-mark" aria-hidden="true">✧</span>
          <span>
            <strong>آخرین ذهن</strong>
            <small>THE LAST MIND</small>
          </span>
        </div>

        <span className="world-map-chapter">فصل نخست · تمدن آرمان</span>
      </header>

      <section className="world-map-heading">
        <p className="world-map-eyebrow">
          <span />
          مسیر بازگرداندن هسته‌ها
        </p>
        <h1>نقشه جهان</h1>
        <p>
          مقصدت را انتخاب کن. وضعیت هر مرحله از پیشرفت واقعی ماجراجویی دریافت می‌شود.
        </p>
      </section>

      {regions.length === 0 ? (
        <section className="world-map-empty" role="status">
          <span aria-hidden="true">⌁</span>
          <h2>نقشه هنوز آماده نیست</h2>
          <p>اطلاعات منطقه‌ها هنوز از داده‌های بازی دریافت نشده است.</p>
          <button type="button" className="world-map-secondary-button" onClick={onBack}>
            بازگشت به خانه
          </button>
        </section>
      ) : (
        <>
          <section className="world-map-landscape" aria-label="انتخاب منطقه">
            <div className="world-map-landscape-header">
              <div>
                <span className="world-map-overline">WORLD ATLAS / 01</span>
                <h2>سرزمین‌های شناخته‌شده</h2>
              </div>
              <span className="world-map-region-count">
                {regions.length.toLocaleString("fa-IR")} منطقه
              </span>
            </div>

            <div className="world-map-canvas">
              <div className="world-map-contour contour-one" aria-hidden="true" />
              <div className="world-map-contour contour-two" aria-hidden="true" />
              <div className="world-map-contour contour-three" aria-hidden="true" />

              <svg
                className="world-map-route"
                viewBox="0 0 900 360"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path className="route-shadow" d="M145 250 C260 315 320 105 455 120 S650 310 775 218" />
                <path className="route-dash" d="M145 250 C260 315 320 105 455 120 S650 310 775 218" />
              </svg>

              {regions.map((region, index) => {
                const position = region.position;
                const isSelected = selectedRegion?.id === region.id;
                const isLocked = region.status === "locked";

                return (
                  <button
                    key={region.id}
                    type="button"
                    className={
                      "world-map-marker marker-" +
                      position +
                      (isSelected ? " is-selected" : "") +
                      (isLocked ? " is-locked" : "")
                    }
                    onClick={() => handleRegionSelect(region)}
                    disabled={isLocked}
                    aria-pressed={isSelected}
                    aria-label={
                      region.name +
                      (isLocked ? "، قفل‌شده" : "، انتخاب منطقه")
                    }
                  >
                    <span className="world-map-marker-ring">
                      <span className="world-map-marker-core">
                        {isLocked ? "⌑" : String(region.order).padStart(2, "۰")}
                      </span>
                    </span>
                    <span className="world-map-marker-copy">
                      <strong>{region.name}</strong>
                      <small>{isLocked ? "به‌زودی" : "ورود به منطقه"}</small>
                    </span>
                    {index === 0 && !isLocked && (
                      <span className="world-map-origin">آغاز سفر</span>
                    )}
                  </button>
                );
              })}

              <span className="world-map-compass" aria-hidden="true">
                <span>N</span>
                ✥
              </span>
              <span className="world-map-coordinate coordinate-one" aria-hidden="true">
                ۳۵° آرمان
              </span>
              <span className="world-map-coordinate coordinate-two" aria-hidden="true">
                مسیر هسته‌ها
              </span>
            </div>

            <div className="world-map-legend">
              <span><i className="legend-open" /> منطقه در دسترس</span>
              <span><i className="legend-locked" /> منطقه قفل‌شده</span>
              <span><i className="legend-path" /> مسیر کاوش</span>
            </div>
          </section>

          {selectedRegion && (
            <section className="world-map-detail" aria-labelledby="selected-region-title">
              <div className="world-map-region-intro">
                <div className="world-map-region-title-row">
                  <div className="world-map-region-emblem" aria-hidden="true">⌘</div>
                  <div>
                    <span className="world-map-overline">
                      REGION / {String(selectedRegion.order).padStart(2, "0")}
                    </span>
                    <h2 id="selected-region-title">{selectedRegion.name}</h2>
                  </div>
                </div>

                <p className="world-map-region-description">
                  {selectedRegion.description}
                </p>

                <div className="world-map-region-meta">
                  <span>
                    <small>نگهبان منطقه</small>
                    <strong>{selectedRegion.guardianName}</strong>
                  </span>
                  <span>
                    <small>مراحل قابل ورود</small>
                    <strong>
                      {enterableStages.toLocaleString("fa-IR")} از{" "}
                      {selectedRegion.stages.length.toLocaleString("fa-IR")}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="world-map-stage-area">
                <div className="world-map-stage-heading">
                  <div>
                    <span className="world-map-overline">YOUR NEXT STEP</span>
                    <h3>مسیر این منطقه</h3>
                  </div>
                  <span className="world-map-stage-hint">برای دیدن جزئیات، یک مرحله را انتخاب کن</span>
                </div>

                {selectedRegion.stages.length > 0 ? (
                  <div className="world-map-stage-grid">
                    {selectedRegion.stages.map((stage) => {
                      const isLocked = stage.status === "locked";
                      const isSelected = selectedStage?.id === stage.id;

                      return (
                        <button
                          key={stage.id}
                          type="button"
                          className={
                            "world-map-stage" +
                            (stage.kind === "boss" ? " is-boss" : "") +
                            (stage.status === "completed" ? " is-completed" : "") +
                            (isSelected ? " is-selected" : "") +
                            (isLocked ? " is-locked" : "")
                          }
                          onClick={() => setSelectedStageId(stage.id)}
                          disabled={isLocked}
                          aria-pressed={isSelected}
                          aria-label={stage.title + "، " + statusLabel(stage.status)}
                        >
                          <span className="world-map-stage-icon" aria-hidden="true">
                            {stageIcon(stage)}
                          </span>
                          <span className="world-map-stage-copy">
                            <strong>{stage.title}</strong>
                            <small>{stage.kind === "boss" ? "نبرد نگهبان" : "مرحله اصلی"}</small>
                          </span>
                          <span className="world-map-stage-status">
                            {statusLabel(stage.status)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="world-map-no-stages" role="status">
                    مرحله‌ای برای این منطقه از موتور بازی دریافت نشده است.
                  </div>
                )}

                <div className="world-map-entry-row">
                  <div className="world-map-selected-stage" aria-live="polite">
                    {selectedStage ? (
                      <>
                        <span className="world-map-selected-stage-icon" aria-hidden="true">✧</span>
                        <span>
                          <small>مرحله انتخاب‌شده</small>
                          <strong>{selectedStage.title}</strong>
                        </span>
                      </>
                    ) : (
                      <span className="world-map-no-selection">
                        هنوز مرحله‌ی قابل ورودی در این منطقه وجود ندارد.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="world-map-enter-button"
                    onClick={handleEnterStage}
                    disabled={
                      selectedRegion.status === "locked" ||
                      !selectedStage ||
                      selectedStage.status === "locked"
                    }
                  >
                    <span>
                      {selectedStage?.status === "completed"
                        ? "ورود دوباره به مرحله"
                        : "شروع مرحله"}
                    </span>
                    <span aria-hidden="true">←</span>
                  </button>
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <footer className="world-map-footer">
        <span>THE LAST MIND</span>
        <span>هر هسته، بخشی از حقیقت را به یاد می‌آورد.</span>
      </footer>
    </main>
  );
}
