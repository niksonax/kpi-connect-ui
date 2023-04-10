import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const PersonaPage = (props: Props) => {
  const { t } = useTranslation();
  
  return <div>{t("HumanResources.PersonaPage")}</div>;
};

export default PersonaPage;
