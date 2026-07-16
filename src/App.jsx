import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Input from "./components/Input/Input";
import Badge from "./components/Badge/Badge";
import Alert from "./components/Alert/Alert";
import Avatar from "./components/Avatar/Avatar";
import Loader from "./components/Loader/Loader";
import Modal from "./components/Modal/Modal";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar brand="TechNova UI Kit" />

      <div className="container py-5">

        {/* Hero Section */}
        <section id="home" className="text-center py-5">

    <h1 className="display-3 fw-bold">
        TechNova UI Kit
    </h1>

    <p className="lead text-muted">
        A reusable React component library built with React,
        Bootstrap and modern frontend practices.
    </p>

    <a
        href="#buttons"
        className="btn btn-primary btn-lg mt-3"
    >
        Explore Components
    </a>

</section>

        {/* Buttons */}
        <section id="buttons" className="mb-5">
          <hr />
          <h2 className="fw-bold">Buttons</h2>
          <p className="text-muted">
            Reusable button component with multiple variants.
          </p>

          <div className="d-flex gap-3 flex-wrap mt-3">
            <Button text="Primary" type="primary" />
            <Button text="Success" type="success" />
            <Button text="Danger" type="danger" />
          </div>
        </section>

        {/* Input */}
        <section id="input" className="mb-5">
          <hr />
          <h2 className="fw-bold">Input</h2>
          <p className="text-muted">
            Reusable input component.
          </p>

          <Input placeholder="Enter your name" />
        </section>

        {/* Badges */}
        <section id="badges" className="mb-5">
          <hr />
          <h2 className="fw-bold">Badges</h2>
          <p className="text-muted">
            Badge component for labels and status.
          </p>

          <div className="d-flex gap-3 flex-wrap mt-3">
            <Badge text="React" color="primary" />
            <Badge text="Success" color="success" />
            <Badge text="Warning" color="warning" />
            <Badge text="Danger" color="danger" />
          </div>
        </section>

        {/* Alerts */}
        <section id="alerts" className="mb-5">
          <hr />
          <h2 className="fw-bold">Alerts</h2>
          <p className="text-muted">
            Alert messages for notifications.
          </p>

          <Alert
            message="Profile updated successfully!"
            type="success"
          />

          <Alert
            message="Please fill all required fields."
            type="warning"
          />

          <Alert
            message="Something went wrong!"
            type="danger"
          />

          <Alert
            message="New update available."
            type="info"
          />
        </section>

        {/* Avatar */}
        <section id="avatar" className="mb-5">
          <hr />
          <h2 className="fw-bold">Avatar</h2>
          <p className="text-muted">
            Avatar component with different sizes.
          </p>

          <div className="d-flex gap-5 flex-wrap mt-3">

            <Avatar
              image="https://avatars.githubusercontent.com/u/9919?v=4"
              name="GitHub"
              size="sm"
            />

            <Avatar
              image="https://avatars.githubusercontent.com/u/9919?v=4"
              name="GitHub"
              size="md"
            />

            <Avatar
              image="https://avatars.githubusercontent.com/u/9919?v=4"
              name="GitHub"
              size="lg"
            />

          </div>
        </section>

        {/* Loader */}
        <section id="loader" className="mb-5">
          <hr />
          <h2 className="fw-bold">Loader</h2>
          <p className="text-muted">
            Animated loading spinner.
          </p>

          <Loader />
        </section>

        {/* Modal */}
        <section id="modal" className="mb-5">
          <hr />
          <h2 className="fw-bold">Modal</h2>
          <p className="text-muted">
            Bootstrap reusable modal component.
          </p>

          <Modal
            title="TechNova UI Kit"
            body="This is a reusable Bootstrap modal component."
            buttonText="Open Modal"
            modalId="techNovaModal"
          />
        </section>

        {/* Card */}
        <section id="cards" className="mb-5">
          <hr />
          <h2 className="fw-bold">Cards</h2>
          <p className="text-muted">
            Reusable card component.
          </p>

          <Card
            title="React UI Kit"
            description="Reusable React component library built using Bootstrap."
          />
        </section>

      </div>

      {/* Footer */}
      <Footer brand="TechNova UI Kit" />
    </>
  );
}

export default App;