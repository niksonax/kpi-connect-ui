import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const ScientometricIndicatorsPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.ScientometricIndicatorsPage")}</div>;
};

export default ScientometricIndicatorsPage;
