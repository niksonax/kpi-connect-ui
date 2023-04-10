import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const ScienceIndex = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.ScienceIndexPage")}</div>;
};

export default ScienceIndex;
