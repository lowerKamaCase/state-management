import './empty-page.css';

export function EmptyPage() {
  return (
    <section className="empty-page" aria-labelledby="empty-page-title">
      <div className="empty-page-message">
        <h1 id="empty-page-title">Choose an example</h1>
        <p>
          Select a page from the menu on the left to explore a state manager or
          an architecture approach.
        </p>
      </div>
    </section>
  );
}
