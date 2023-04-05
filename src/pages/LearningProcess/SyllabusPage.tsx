import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const SyllabusPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("LearningProcess.Syllabus.Contant")}</div>;
};

export default SyllabusPage;
