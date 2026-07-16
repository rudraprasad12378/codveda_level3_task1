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
      <Navbar brand="TechNova UI Kit" />

      <div className="container py-5">

        <h1 className="text-center mb-5">
          TechNova UI Kit
        </h1>
      {/* BUTTONS */}
      <section className="mb-5">

        <h2>Buttons</h2>

        <div className="d-flex gap-3 mt-3 flex-wrap">

          <Button text="Primary" type="primary" size="md" />

          <Button text="Success" type="success" size="md" />

          <Button text="Danger" type="danger" size="md" />

        </div>

      </section>
      {/* INPUT */}

<section className="mb-5">

  <h2>Input</h2>

  <div className="mt-3">

    <Input placeholder="Enter your name" />

  </div>

</section>
            {/* BADGES */}

<section className="mb-5">

  <h2>Badges</h2>

  <div className="mt-3 d-flex gap-3 flex-wrap">

    <Badge text="React" color="primary" />

    <Badge text="Success" color="success" />

    <Badge text="Warning" color="warning" />

    <Badge text="Danger" color="danger" />

  </div>

</section>
      {/* ALERTS */}
      <section className="mb-5">
        
        <h2>Alerts</h2>
         <div className="mt-3">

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

  </div>

</section>
   {/* AVATAR */}

<section className="mb-5">

  <h2>Avatar</h2>

  <div className="d-flex gap-5 mt-3 flex-wrap">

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

{/* LOADER */}

<section className="mb-5">

  <h2>Loader</h2>

  <Loader />

</section>   
{/* MODAL */}

<section className="mb-5">

  <h2>Modal</h2>

  <div className="mt-3">

    <Modal
      title="TechNova UI Kit"
      body="This is a reusable Bootstrap modal component."
      buttonText="Open Modal"
      modalId="techNovaModal"
    />

  </div>

</section>

      {/* CARD */}

      <section>

        <h2>Cards</h2>

        <div className="mt-3">

          <Card
            title="React UI"
            description="Reusable React component."
          />

        </div>

      </section>

    </div>
    <Footer
  brand="TechNova UI Kit"
/>
    </>
  );
}

export default App;