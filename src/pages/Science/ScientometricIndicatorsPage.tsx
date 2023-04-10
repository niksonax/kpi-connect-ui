import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const ScientometricIndicatorsPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("page.ScientometricIndicatorsPage")}</div>;
};

export default ScientometricIndicatorsPage;
