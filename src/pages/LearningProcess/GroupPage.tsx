import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const GroupPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("LearningProcess.Group.Contant")}</div>;
};

export default GroupPage;
