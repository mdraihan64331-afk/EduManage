import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { serverURL } from "../App";
import { setFeesData } from "../redux/feesSlice";

function useGetFees() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fatchFees = async () => {
      try {
        const result = await axios.get(
          `${serverURL}/api/fees-payment/all-fees`,
          {
            withCredentials: true,
          },
        );

        dispatch(setFeesData(result.data));
      } catch (error) {
        console.log(error);
      }
    };
    fatchFees();
  }, []);
}

export default useGetFees;
