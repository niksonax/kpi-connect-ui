import React from "react";
import { useTranslation } from 'react-i18next';


type Props = {};

const LibraryIndex = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("Library.LibraryIndex.Contant")}LibraryIndex</div>;
};

export default LibraryIndex;
