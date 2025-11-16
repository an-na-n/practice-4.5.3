import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Navigate,
} from "react-router-dom";
import { VacanciesPage } from "./pages/vacancies_page/VacanciesPage";
import { VacanciesList } from "./components/vacancies_list/VacanciesList";
import { VacancyPage } from "./pages/vacancy_page/VacancyPage";
import { NotFoundPage } from "./pages/notfound_page/NotFoundPage";
import { Layout } from "./components/layout/Layout";
import { AboutPage } from "./pages/about_page/AboutPage";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/vacancies" replace />} />
        <Route path="vacancies/" element={<VacanciesPage />}>
          <Route index element={<VacanciesList />} />
          <Route path="moscow" element={<VacanciesList />} />
          <Route path="petersburg" element={<VacanciesList />} />
        </Route>
        <Route
          path="vacancies/:id"
          element={<VacancyPage />}
          errorElement={<NotFoundPage />}
        />
        <Route
          path="about"
          element={<AboutPage />}
          errorElement={<NotFoundPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </>
  ),
  { basename: "/practice-4.5.3" }
);
