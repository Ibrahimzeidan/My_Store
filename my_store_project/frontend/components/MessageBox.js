import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

const iconMap = {
  info: InformationCircleIcon,
  success: CheckCircleIcon,
  error: ExclamationTriangleIcon,
};

export default function MessageBox({ children, variant = 'info' }) {
  const Icon = iconMap[variant] || InformationCircleIcon;

  return (
    <div className={`message-box message-${variant}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
