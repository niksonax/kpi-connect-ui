import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const MarkPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.MarkPage")}</div>;
};

export default MarkPage;
