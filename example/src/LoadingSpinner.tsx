import './loadingSpinner.css';

interface Props {
  loading?: boolean;
}

function LoadingSpinner({loading = true}: Props) {
  return loading ? (
    <div className="loading-spinner">
      <div className="pulse" />
      <div className="pulse pulse-2" />
      <div className="pulse pulse-3" />
    </div>
  ) : null;
};

export default LoadingSpinner;
