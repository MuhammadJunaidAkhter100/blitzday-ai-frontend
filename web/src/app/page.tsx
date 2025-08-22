'use client'
import { Box, Button } from "@mui/material";
import { Hero, Info, CutBusyWork, ScheduleADemo } from "@/Views/Home";
import { useRouter } from "next/navigation";
import { isUserLoggedIn } from "@/utils/methods";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [hasUser, setHasUser] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    setHasUser(isUserLoggedIn());
  }, [])

  return (
    <>
      <Box
        sx={{
          overflow: 'hidden',
          position: 'relative',
          isolation: 'isolate',
          '&:before': {
            display: 'block',
            content: '""',
            position: 'absolute',
            top: 24,
            right: '-5%',
            width: 460,
            aspectRatio: '1/1',
            zIndex: -1,
            background: 'linear-gradient(180deg, rgba(93, 34, 254, 0.2) 0%, rgba(93, 34, 254, 0) 100%)',
            borderRadius: '50%',
            overflow: 'hidden',
            filter: 'blur(100px)',
          },
          '&:after': {
            display: 'block',
            content: '""',
            position: 'absolute',
            top: '30%',
            left: '-15%',
            width: 760,
            aspectRatio: '1/1',
            zIndex: -1,
            background: 'linear-gradient(180deg, rgba(93, 34, 254, 0.2) 0%, rgba(93, 34, 254, 0) 100%)',
            borderRadius: '50%',
            overflow: 'hidden',
            filter: 'blur(100px)',
          }
        }}
      >


        <Box
          py={3}
          pr={3}
          display={'flex'}
          justifyContent={'flex-end'}
          width={'100%'}
        >
          {
          hasUser !== undefined &&  
           !hasUser ? (
            <>
              <Button
                onClick={() => {
                  router.push("/login")
                }}
                variant="contained"
              >
                Login
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => {
                  router.push("/dashboard")
                }}
                variant="contained"
              >
                Dashboard
              </Button>
            </>)}

        </Box>
        <Hero />
      </Box>
      <Info />
      <CutBusyWork />
      <ScheduleADemo />
    </>
  );
}
