import React from "react";
import { useTranslation } from 'react-i18next';


type Props = {};

const ThesisPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.ThesisPage")}</div>;
};

export default ThesisPage;
