import { Lock } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const AccessDenied = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="access-denied">
      <section
        className="access-denied__card"
        aria-labelledby="access-denied-title"
      >
        <span
          className="access-denied__accent"
          aria-hidden="true"
        />

        <div className="access-denied__badge">
          <Lock className="access-denied__icon" aria-hidden="true" />
        </div>

        <h2
          id="access-denied-title"
          className="access-denied__title"
        >
          {t("accessDenied.cannotAccess")}
        </h2>

        <p className="access-denied__helper">{t("accessDenied.helperText")}</p>

        <span
          className="access-denied__divider"
          aria-hidden="true"
        />

        <div className="access-denied__actions">
          <button
            type="button"
            className="access-denied__btn access-denied__btn--ghost"
            onClick={() => navigate(-1)}
          >
            {t("common.Back")}
          </button>
          <button
            type="button"
            className="access-denied__btn access-denied__btn--primary"
            onClick={() => navigate("/pos")}
          >
            {t("accessDenied.backToHome")}
          </button>
        </div>
      </section>
    </div>
  );
};

export default AccessDenied;
