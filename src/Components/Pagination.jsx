import "./Pagination.css";

export default function Pagination({ currentPage, onPageChange }) {
  const prev = () => onPageChange(currentPage - 1);
  const next = () => onPageChange(currentPage + 1);

  return (
    <div className="pagination">
      <button disabled={currentPage <= 1} onClick={prev}>
        ⬅ Prev
      </button>
      <span>Page {currentPage}</span>
      <button onClick={next}>Next ➡</button>
    </div>
  );
}
