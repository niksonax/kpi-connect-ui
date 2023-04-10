import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const ScientificPublicationPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.ScientificPublicationPage")}</div>;
};

export default ScientificPublicationPage;
