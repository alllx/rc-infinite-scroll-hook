import './loadingSpinner.css';

export function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="pulse" />
      <div className="pulse pulse-2" />
      <div className="pulse pulse-3" />
    </div>
  );
}
