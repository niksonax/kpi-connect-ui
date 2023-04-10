import React from "react";
import { useTranslation } from 'react-i18next';


type Props = {};

const DocumentPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.DocumentPage")}</div>;
};

export default DocumentPage;
