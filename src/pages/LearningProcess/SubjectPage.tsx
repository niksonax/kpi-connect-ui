import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const SubjectPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("LearningProcess.Subject.Contant")}</div>;
};

export default SubjectPage;
