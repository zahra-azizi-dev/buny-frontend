import { create } from "zustand";
import { persist } from "zustand/middleware";
export const useReviewStore=create(
    persist(
        (set)=>({
            cartReview:[],
            addItem:(comment)=>
                set((state)=>{
                    return{cartReview:[...state.cartReview,comment]}

                }),
                removeItem:(id)=>
                    set((state)=>({
                        cartReview:state.cartReview.filter((item)=> item.id !==id)
                    })),
                    updateItem:(id,update)=>
                        set((state)=>({
                            cartReview:state.cartReview.map((updatereview)=> updatereview.id===id ?{...updatereview,...update}: updatereview)

                        }))
        }),
        {name:'Review-store'},
    )

)