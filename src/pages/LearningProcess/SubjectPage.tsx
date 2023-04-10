import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const SubjectPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.SubjectPage")}</div>;
};

export default SubjectPage;
