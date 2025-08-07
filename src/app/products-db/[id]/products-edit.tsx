"use client"
import { useActionState } from "react";
import { editProduct, FormState } from "@/actions/products";
import type { Product } from "@/app/products-db/page";
import Submit from "@/components/submit";

export default function ProductEditPage({ product }: { product: Product }) {
    const initialState: FormState = {
        errors: {}
    }
    const editProductWithId = editProduct.bind(null, product.id);
    const [state, formAction] = useActionState(editProductWithId, initialState);
    return (
        <form action={formAction}>
            <h1 className="text-3xl text-center font-bold">Server Action Form Page</h1>
            <div className="max-w-md mx-auto p-4">
                <div>
                    <label className="block mb-2">
                        Title:
                        <input
                            type="text" className="w-full p-2 border rounded"
                            name="title"
                            defaultValue={product.title}
                        />
                    </label>
                    {state.errors.title && <p className=";/text-red-500">{state.errors.title}</p>}
                </div>
                <div>
                    <label className="block mb-2">
                        Price:
                        <input
                            type="number" className="w-full p-2 border rounded"
                            name="price"
                            defaultValue={product.price}
                        />
                    </label>
                    {state.errors.price && <p className="text-red-500">{state.errors.price}</p>}
                </div>
                <div>
                    <label className="block mb-2">
                        Description:
                        <textarea
                            className="w-full p-2 border rounded"
                            name="description"
                            defaultValue={product.description ?? ""}
                        ></textarea>
                        {state.errors.description && <p className="text-red-500">{state.errors.description}</p>}
                    </label>
                </div>
                <Submit />
            </div>
        </form>
    )
}
