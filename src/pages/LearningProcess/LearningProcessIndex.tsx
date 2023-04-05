import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const LearningProcessIndex = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("LearningProcess.LearningProcessIndex.Contant")}</div>;
};

export default LearningProcessIndex;
