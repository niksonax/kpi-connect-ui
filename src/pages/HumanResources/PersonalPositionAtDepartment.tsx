import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const PersonalPositionAtDepartment = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.PersonalPositionAtDepartment")}</div>;
};

export default PersonalPositionAtDepartment;
