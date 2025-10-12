import { reactExtension, Banner, useApi, useCartLines, Status } from "@shopify/ui-extensions-react/checkout"

export default reactExtension("purchase.checkout.block.render", () => (
  <Extension />
))

function Extension() {
  const { settings } = useApi();
  const lines = useCartLines();
  console.log(lines);

  if (lines.some(line => line.merchandise?.id == 'gid://shopify/ProductVariant/52751529541996')) {
  return (
    <Banner title="System Message">
      Thank you for choosing our bundle — enjoy your 10% discount!
    </Banner>
  );
  }

  
}