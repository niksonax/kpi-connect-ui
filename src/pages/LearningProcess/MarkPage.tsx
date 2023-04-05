import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const MarkPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  console.log(useTranslation);
  return <div>{t("LearningProcess.Mark.Contant")}</div>;
};

export default MarkPage;
