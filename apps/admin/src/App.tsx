import { AppProvider, Page, Frame } from '@shopify/polaris';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Vehicles from './pages/Vehicles';
import Fitments from './pages/Fitments';
import Import from './pages/Import';

function App() {
  const navigate = useNavigate();

  const linkComponent = ({ children, url, ...rest }: any) => {
    return (
      <Link to={url} {...rest}>
        {children}
      </Link>
    );
  };

  return (
    <AppProvider
      i18n={{
        Polaris: {
          ResourceList: {
            sortingLabel: 'Sort by',
            defaultItemSingular: 'item',
            defaultItemPlural: 'items',
            showing: 'Showing {itemsCount} {resource}',
            Item: {
              viewItem: 'View details for {itemName}',
            },
          },
          Common: {
            checkbox: 'checkbox',
          },
        },
      }}
      linkComponent={linkComponent}
    >
      <Frame>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/fitments" element={<Fitments />} />
          <Route path="/import" element={<Import />} />
        </Routes>
      </Frame>
    </AppProvider>
  );
}

export default App;
