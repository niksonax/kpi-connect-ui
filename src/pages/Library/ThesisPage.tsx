import React from "react";
import { useTranslation } from 'react-i18next';


type Props = {};

const ThesisPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("Library.Thesis.Contant")}</div>;
};

export default ThesisPage;
