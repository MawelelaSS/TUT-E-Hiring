import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="w-full">
      <Header 
        userName="John Doe" 
        userRole="student" 
        notificationCount={3} 
      />
    </div>
  );
}
