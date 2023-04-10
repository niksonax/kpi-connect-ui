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
      textKey: "menuName.LearningProcess",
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
          textKey: "menuName.Mark",
        },
      },
      {
        path: "/learning-process/group",
        element: <GroupPage />,
        state: "learningProcess.group",
        sidebarProps: {
          textKey: "menuName.Group",
        },
      },
      {
        path: "/learning-process/subject",
        element: <SubjectPage />,
        state: "learningProcess.subject",
        sidebarProps: {
          textKey: "menuName.Subject",
        },
      },
      {
        path: "/learning-process/syllabus",
        element: <SyllabusPage />,
        state: "learningProcess.syllabus",
        sidebarProps: {
          textKey: "menuName.Syllabus",
        },
      },
    ],
  },
  {
    path: "/science",
    element: <ScienceLayout />,
    state: "science",
    sidebarProps: {
      textKey: "menuName.Science",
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
          textKey: "menuName.ScientificProject",
        },
      },
      {
        path: "/science/scientific-publication",
        element: <ScientificPublicationPage />,
        state: "science.scientificPublication",
        sidebarProps: {
          textKey: "menuName.ScientificPublication",
        },
      },
      {
        path: "/science/scientometric-indicators",
        element: <ScientometricIndicatorsPage />,
        state: "science.scientometricIndicators",
        sidebarProps: {
          textKey: "menuName.ScientometricIndicators",
        },
      },
      {
        path: "/science/personal-scientometric-indicators",
        element: <PersonalScientometricIndicatorsPage />,
        state: "science.personalScientometricIndicators",
        sidebarProps: {
          textKey: "menuName.PersonalScientometricIndicators",
        },
      },
    ],
  },
  {
    path: "/library",
    element: <LibraryLayout />,
    state: "library",
    sidebarProps: {
      textKey: "menuName.Library",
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
          textKey: "menuName.Document",
        },
      },
      {
        path: "/library/thesis",
        element: <ThesisPage />,
        state: "library.thesis",
        sidebarProps: {
          textKey: "menuName.Thesis",
        },
      },
    ],
  },
];


export default appRoutes;
