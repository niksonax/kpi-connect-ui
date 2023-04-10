import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const LearningProcessIndex = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("page.LearningProcessIndex")}</div>;
};

export default LearningProcessIndex;
