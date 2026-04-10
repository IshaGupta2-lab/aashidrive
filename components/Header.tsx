import React from 'react';
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Search from '@/components/Search';
import FileUploader from '@/components/FileUploader';
import { SignOutUser } from '@/lib/actions/user.action';

const Header = ({ userId, accountId }: { userId: string; accountId: string }) => {
  return (
    <header className="header flex items-center justify-between p-4 bg-gray-100 shadow-md">
      {/* Search Component */}
      <Search />

      {/* Wrapper for File Uploader and Logout Button */}
      <div className="flex items-center space-x-4">
        {/* File Uploader */}
        <FileUploader ownerId={userId} accountId={accountId} />

        {/* Logout Button */}
        <form
          action={async () => {
            'use server';
            await SignOutUser();
          }}
        >
          <Button type="submit" className="sign-out-button flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
            <Image
              src="/assets/icons/logout.svg" // Corrected the path
              alt="Logout"
              width={24}
              height={24}
              className="w-6 h-6"
            />
           
          </Button>
        </form>
      </div>
    </header>
  );
};

export default Header;
