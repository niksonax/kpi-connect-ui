import { AppBar, Toolbar, Typography } from "@mui/material";
import colorConfigs from "../../configs/colorConfigs";
import sizeConfigs from "../../configs/sizeConfigs";
// import "../../../src/utils/i18n"
import { useTranslation } from 'react-i18next';

const Topbar = () => {

  const { t, i18n } = useTranslation();

  // const changeLanguage = (language:any) => {
  //   i18n.changeLanguage(language);
  // };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${sizeConfigs.sidebar.width})`,
        ml: sizeConfigs.sidebar.width,
        boxShadow: "unset",
        backgroundColor: colorConfigs.topbar.bg,
        color: colorConfigs.topbar.color,
      }}
    >
      <Toolbar>
        <Typography variant="h6" margin="auto">
          {t("mainPage.title")}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;