import type {
  CartTransformRunInput,
  CartTransformRunResult,
  CartLine,
  CartOperation
} from "../generated/api";


export function cartTransformRun(input: CartTransformRunInput): CartTransformRunResult {
  const groupedItems: Record<string, string[]>={};
  input.cart.lines.forEach((line) => {
  	const bundleId = line.bundleId;
  	if(bundleId && bundleId.value){
  		if(!groupedItems[bundleId.value]){
  			groupedItems[bundleId.value] = [];
  		}

  		groupedItems[bundleId.value].push(line);
      console.log(line);
  	}
  });

  return {
  	operations: [
  		...Object.values(groupedItems).map((group) => {
        const newTitle = group.map((line) => line.merchandise?.product?.title || "test").join(" + ");
  			const mergeOperation: CartOperation = {
  				linesMerge: {
  					cartLines: group.map((line) => {
  						return {
  							cartLineId: line.id,
  							quantity: line.quantity,
  						};
  					}),
  					parentVariantId: "gid://shopify/ProductVariant/52751529541996",
            title: newTitle,
  					price: {
  						percentageDecrease: {
  							value: 10,
  						}
  					}
  				},		
  			};
  			return mergeOperation;
  		}),
  	],
  };
};