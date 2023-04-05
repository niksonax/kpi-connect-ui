import { Outlet } from "react-router-dom";
import { useTranslation } from 'react-i18next';

const LearningProcessLayout = () => {
  const { t, i18n } = useTranslation();

  return (
    <>
      <Outlet />
    </>
  );
};

export default LearningProcessLayout;
