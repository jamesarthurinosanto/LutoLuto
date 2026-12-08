import CategoryList from "./CategoryList";
import { ButtonLink } from "../components/ui";

// Categories page: the existing category list with an "Add Category" button on the top right.
export default function CategoryIndex() {
  return (
    <>
      <div className="flex justify-end">
        <ButtonLink to="/categories/new">Add Category</ButtonLink>
      </div>
      <CategoryList />
    </>
  );
}
