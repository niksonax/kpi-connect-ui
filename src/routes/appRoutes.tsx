import { RouteType } from "./config";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import LibraryBooksOutlinedIcon from "@mui/icons-material/LibraryBooksOutlined";
import HomePage from "../pages/Home/HomePage";
import LearningProcessLayout from "../pages/LearningProcess/LearningProcessLayout";
import LearningProcessIndex from "../pages/LearningProcess/LearningProcessIndex";
import SubjectPage from "../pages/LearningProcess/SubjectPage";
import GroupPage from "../pages/LearningProcess/GroupPage";
import MarkPage from "../pages/LearningProcess/MarkPage";
import SyllabusPage from "../pages/LearningProcess/SyllabusPage";
import ScienceLayout from "../pages/Science/ScienceLayout";
import ScienceIndex from "../pages/Science/ScienceIndex";
import ScientificProjectPage from "../pages/Science/ScientificProjectPage";
import ScientificPublicationPage from "../pages/Science/ScientificPublicationPage";
import ScientometricIndicatorsPage from "../pages/Science/ScientometricIndicatorsPage";
import PersonalScientometricIndicatorsPage from "../pages/Science/PersonalScientometricIndicatorsPage";
import LibraryLayout from "../pages/Library/LibraryLayout";
import LibraryIndex from "../pages/Library/LibraryIndex";
import DocumentPage from "../pages/Library/DocumentPage";
import ThesisPage from "../pages/Library/ThesisPage";

const appRoutes: RouteType[] = [
  {
    index: true,
    element: <HomePage />,
    state: "home",
  },
  {
    path: "/learning-process",
    element: <LearningProcessLayout />,
    state: "learningProcess",
    sidebarProps: {
      displayText: "Learning Process",
      icon: <SchoolOutlinedIcon />,
    },
    child: [
      {
        index: true,
        element: <LearningProcessIndex />,
        state: "learningProcess.index",
      },
      {
        path: "/learning-process/mark",
        element: <MarkPage />,
        state: "learningProcess.mark",
        sidebarProps: {
          displayText: "Mark",
        },
      },
      {
        path: "/learning-process/group",
        element: <GroupPage />,
        state: "learningProcess.group",
        sidebarProps: {
          displayText: "Group",
        },
      },
      {
        path: "/learning-process/subject",
        element: <SubjectPage />,
        state: "learningProcess.subject",
        sidebarProps: {
          displayText: "Subject",
        },
      },
      {
        path: "/learning-process/syllabus",
        element: <SyllabusPage />,
        state: "learningProcess.syllabus",
        sidebarProps: {
          displayText: "Syllabus",
        },
      },
    ],
  },
  {
    path: "/science",
    element: <ScienceLayout />,
    state: "science",
    sidebarProps: {
      displayText: "Science",
      icon: <ScienceOutlinedIcon />,
    },
    child: [
      {
        index: true,
        element: <ScienceIndex />,
        state: "science.index",
      },
      {
        path: "/science/scientific-project",
        element: <ScientificProjectPage />,
        state: "science.scientificProject",
        sidebarProps: {
          displayText: "Scientific Project",
        },
      },
      {
        path: "/science/scientific-publication",
        element: <ScientificPublicationPage />,
        state: "science.scientificPublication",
        sidebarProps: {
          displayText: "Scientific Publication",
        },
      },
      {
        path: "/science/scientometric-indicators",
        element: <ScientometricIndicatorsPage />,
        state: "science.scientometricIndicators",
        sidebarProps: {
          displayText: "Scientometric Indicators",
        },
      },
      {
        path: "/science/personal-scientometric-indicators",
        element: <PersonalScientometricIndicatorsPage />,
        state: "science.personalScientometricIndicators",
        sidebarProps: {
          displayText: "Personal Scientometric Indicators",
        },
      },
    ],
  },
  {
    path: "/library",
    element: <LibraryLayout />,
    state: "library",
    sidebarProps: {
      displayText: "Library",
      icon: <LibraryBooksOutlinedIcon />,
    },
    child: [
      {
        index: true,
        element: <LibraryIndex />,
        state: "library.index",
      },
      {
        path: "/library/document",
        element: <DocumentPage />,
        state: "library.document",
        sidebarProps: {
          displayText: "Document",
        },
      },
      {
        path: "/library/thesis",
        element: <ThesisPage />,
        state: "library.thesis",
        sidebarProps: {
          displayText: "Thesis",
        },
      },
    ],
  },
  /* {
    path: "/component",
    element: <ComponentPageLayout />,
    state: "component",
    sidebarProps: {
      displayText: "Components",
      icon: <AppsOutlinedIcon />,
    },
    child: [
      {
        path: "/component/alert",
        element: <AlertPage />,
        state: "component.alert",
        sidebarProps: {
          displayText: "Alert",
        },
      },
      {
        path: "/component/button",
        element: <ButtonPage />,
        state: "component.button",
        sidebarProps: {
          displayText: "Button",
        },
      },
    ],
  },
  {
    path: "/documentation",
    element: <DocumentationPage />,
    state: "documentation",
    sidebarProps: {
      displayText: "Documentation",
      icon: <ArticleOutlinedIcon />,
    },
  },
  {
    path: "/changelog",
    element: <ChangelogPage />,
    state: "changelog",
    sidebarProps: {
      displayText: "Changelog",
      icon: <FormatListBulletedOutlinedIcon />,
    },
  }, */
];

export default appRoutes;
