import { useState } from "react";
import { useCategory } from "../context/CategoryContext";

const CategoriesPage = () => {
  const { categories, loading, addCategory, deleteCategory } = useCategory();
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setIsSubmitting(true);
    try {
      await addCategory(newCategoryName);
      setNewCategoryName("");
    } catch (error) {
      alert("Failed to add category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await deleteCategory(id);
      } catch (error) {
        alert("Failed to delete category");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <h1 className="text-3xl font-bold text-zinc-900 mb-6">Categories</h1>

      {/* Add Category Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 mb-8 max-w-xl">
        <h2 className="text-xl font-bold text-zinc-800 mb-4">
          Add New Category
        </h2>
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Category Name"
            className="flex-grow border border-zinc-300 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-zinc-50"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-6 rounded-xl transition duration-200 shadow-md shadow-indigo-200 disabled:opacity-50"
          >
            {isSubmitting ? "Adding..." : "Add"}
          </button>
        </form>
      </div>

      {/* Categories List */}
      <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden max-w-3xl">
        <table className="w-full text-left">
          <thead className="bg-zinc-50 border-b border-zinc-100">
            <tr>
              <th className="p-4 font-bold text-zinc-600">ID</th>
              <th className="p-4 font-bold text-zinc-600">Name</th>
              <th className="p-4 font-bold text-zinc-600 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-8 text-center text-zinc-400">
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr
                  key={category.id}
                  className="border-b border-zinc-50 last:border-none hover:bg-zinc-50 transition-colors"
                >
                  <td className="p-4 text-zinc-500">#{category.id}</td>
                  <td className="p-4 font-medium text-zinc-900">
                    {category.name}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="text-rose-500 hover:text-rose-700 font-medium px-3 py-1 rounded-lg hover:bg-rose-50 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoriesPage;
