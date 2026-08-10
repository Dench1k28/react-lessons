import {useEffect} from "react";
import {useAppDispatch, useAppSelector} from "../redux/store.ts";
import {commentActions} from "../redux/slices/CommentSlice.ts";
import type {IComment} from "../models/IComment.ts";


export const CommentsPage  = () => {
    const dispatch = useAppDispatch();
    const comments = useAppSelector((state) => state.commentStoreSlice.comments);
    useEffect(()=>{
        dispatch(commentActions.loadComments());
    },[])

    return(
        <>
            {comments.map((comment:IComment) => (<div key={comment.id}>{comment.name}</div>))}
        </>
    )
}