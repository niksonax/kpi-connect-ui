import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const PersonalScientometricIndicatorsPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.PersonalScientometricIndicatorsPage")}</div>;
};


export default PersonalScientometricIndicatorsPage;
