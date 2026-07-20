// Render Components Based on User Roles 
function RoleAuthentication() {
  const isLoggedIn = true;
  const role = "Admin";
  function renderDashboard() {
    if (!isLoggedIn) {
      return (
        <div>
          <h2>Please Login</h2>
          <button>Login</button>
        </div>
      );
    }
    switch (role) {
      case "Admin":
        return (
          <div>
            <h2>Admin Dashboard</h2>
            <p>Manage Users and Products</p>
            <button>Manage</button>
          </div>
        );
      case "User":
        return (
          <div>
            <h2>User Dashboard</h2>
            <p>View Your Orders</p>
            <button>My Orders</button>
          </div>
        );
      default:
        return (
          <div>
            <h2>Guest Dashboard</h2>
            <p>Limited Access</p>
          </div>
        );
    }
  }
  return (
    <div>
      <h1>Role Based Authentication</h1>
      {renderDashboard()}
    </div>
  );
}
export default RoleAuthentication;
 