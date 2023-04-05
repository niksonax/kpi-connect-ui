import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const PersonaPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.PersonaPage")}</div>;
};

export default PersonaPage;
