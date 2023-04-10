import React from "react";
import { useTranslation } from 'react-i18next';


type Props = {};

const DocumentPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("page.DocumentPage")}</div>;
};

export default DocumentPage;
