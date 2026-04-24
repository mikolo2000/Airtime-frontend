import Button from "./components/ui/Button/Button";
import "./styles/globals.css";
import Card from "./components/ui/Card/Card";
import Chip from "./components/ui/Chip/Chip";
import Container from "./components/ui/Container/Container";
import DashboardContainer from "./components/ui/DashboardContainer/DashboardContainer";
import Error from "./components/ui/Error/Error";
import FundWalletInput from "./components/ui/FundWalletInput/FundWalletInput";
import Input from "./components/ui/Input/Input";
import InputPassword from "./components/ui/InputPassword/InputPassword";
import Loader from "./components/ui/Loader/Loader";
import NavLink from "./components/ui/NavLink/NavLink";
import Panel from "./components/ui/Panel/Panel";

function App() {
  return (
    <>
      <section>
        <Button>Click me</Button>
        <Card>
          <DashboardContainer>
            <Container>
              <h1 className="text-2xl font-bold mb-4">Card Title</h1>
              <p className="text-gray-700 mb-4">
                This is a card component. It can be used to display content in a
                structured way.
              </p>
              <Chip color="success">Success</Chip>
              <Chip color="error" className="ml-2">
                Error
              </Chip>
              <Chip color="warning" className="ml-2">
                Warning
              </Chip>
              <Chip color="info" className="ml-2">
                Info
              </Chip>
            </Container>
            fund wallet input:
            <FundWalletInput
              label="Amount"
              name="amount"
              onChange={(e) => console.log(e.target.value)}
              error="Invalid amount"
              className="mt-4"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              onChange={(e) => console.log(e.target.value)}
              error="Invalid email"
              className="mt-4"
            />
            <InputPassword
              label="Password"
              name="password"
              onChange={(e) => console.log(e.target.value)}
              error="Invalid password"
              className="mt-4"
            />
          </DashboardContainer>
        </Card>
        <Error
          error="Something went wrong!"
          onRetry={() => alert("Retrying...")}
          className="mt-4"
        />
          
          <nav className="mt-4">
            <NavLink href="/dashboard" icon="dashboard">Dashboard</NavLink>
            <NavLink href="/fund" icon="fund">Fund Wallet</NavLink>
            <NavLink href="/airtime" icon="airtime">Buy Airtime</NavLink>
            <NavLink href="/data" icon="data">Buy Data</NavLink>
            <NavLink href="/electricity" icon="electricity">Pay Electricity</NavLink>
            <NavLink href="/cabletv" icon="cabletv">Pay Cable TV</NavLink>
            <NavLink href="/faq" icon="faq">FAQ</NavLink>
            <NavLink href="/wallet" icon="wallet">Wallet</NavLink>
            <NavLink href="/order" icon="order">Orders</NavLink>
            <NavLink href="/bills" icon="bills">Bills</NavLink>
          </nav>
          <Loader isVisible={true} />
          <Panel header="Panel Header" content="This is the panel content." />
      </section>
    </>
  );
}

export default App;
