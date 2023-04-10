import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const PersonalPositionAtDepartment = (props: Props) => {
  const { t } = useTranslation();
  
  return <div>{t("HumanResources.PersonalPositionAtDepartment")}</div>;
};

export default PersonalPositionAtDepartment;
