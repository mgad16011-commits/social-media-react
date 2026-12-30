import {Button, Modal} from "@heroui/react";
import type { Dispatch, RefObject, SetStateAction } from "react";
import { IoImages } from "react-icons/io5";
import { IoMdCloseCircle } from "react-icons/io";
import type { PostType } from "../../Types/Post.Type";
import  dayjs from 'dayjs'



interface TypeOfModal {
  isOpen?: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  textInput?: RefObject<HTMLTextAreaElement | null>;
  imageInput?: RefObject<HTMLInputElement | null>;
  isUploaded?: string | null;
  handleRemoveImage?: () => void;
  mutate: () => void;
  handleImagePreview?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  buttonText: string;
  buttonType: string;
  placeholderText: string;
  post?: PostType;
  isShare?: boolean;
  upload?: boolean;
  body?: string;
  replyTo?: string;
}

export default function ModalComponent({
  isOpen,
  setIsOpen,
  textInput,
  isUploaded,
  handleRemoveImage,
  imageInput,
  mutate,
  handleImagePreview,
  buttonText,
  buttonType,
  placeholderText,
  post,
  isShare,
  upload,
  body,
  replyTo,
}: TypeOfModal) {

  return (
  <>
    <Modal isOpen={isOpen} onOpenChange={() => setIsOpen(false)}>
      <Modal.Backdrop className="bg-black/50 backdrop-blur-sm">

        <Modal.Container>
          <Modal.Dialog className="w-[calc(100vw-1.5rem)] sm:w-[90vw] sm:max-w-130 max-h-[90dvh] bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-[#EADCF3]/70 overflow-hidden flex flex-col">

            <Modal.CloseTrigger />

            {/* Header */}
            <Modal.Header className="px-4 sm:px-7 pt-5 sm:pt-7 pb-4 sm:pb-5 border-b border-[#EADCF3] shrink-0">

              <div className="flex items-center gap-3">

                <div className="size-10 sm:size-11 rounded-2xl bg-[#F1E7F7] flex items-center justify-center shrink-0">
                  <IoImages className="text-xl sm:text-2xl text-[#A56BC5]" />
                </div>

                <div className="min-w-0">
                  <Modal.Heading className="text-lg sm:text-xl font-bold text-[#76518F]">
                    {buttonText}
                  </Modal.Heading>

                  <p className="text-xs text-[#B5AAB9] mt-1">
                    Share your thoughts with everyone
                  </p>
                </div>

              </div>

            </Modal.Header>

            {/* Body */}
            <Modal.Body className="px-4 sm:px-7 py-4 sm:py-6 space-y-4 sm:space-y-5 overflow-y-auto min-h-0">

              {isShare ? (
                <>
                  <textarea
                    ref={textInput}
                    className="w-full min-h-32 sm:min-h-36 resize-none rounded-2xl p-3 sm:p-4 bg-[#FAF7FC] border border-[#EADCF3] text-[#76518F] placeholder:text-[#B5AAB9] outline-none focus:border-[#C17BCB] focus:ring-2 focus:ring-[#F1E7F7] transition-all duration-200 text-sm sm:text-base"
                    rows={4}
                    placeholder={placeholderText}
                  />

                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={post?.user?.photo}
                      alt={post?.user?.name}
                      className="size-10 sm:size-11 rounded-full object-cover shrink-0"
                    />

                    <div className="min-w-0">
                      <h6 className="text-sm font-bold text-[#76518F] truncate">
                        {post?.user?.name}
                      </h6>

                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-[#B5AAB9] text-xs">
                          @{post?.user?.username}
                        </span>

                        <span className="size-1 rounded-full bg-[#D9C9E0]"></span>

                        <span className="text-[#B5AAB9] text-xs">
                          {dayjs(post?.createdAt).fromNow()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 sm:px-4 py-3 sm:py-4 rounded-2xl bg-[#FAF7FC] space-y-4">

                    {body && (
                      <h2 className="text-[#76518F] text-sm sm:text-base leading-7 font-medium whitespace-pre-wrap wrap-break-words">
                        {body}
                      </h2>
                    )}

                    {post?.image && (
                      <figure className="overflow-hidden rounded-xl">
                        <img
                          src={post?.image}
                          alt={post?.body}
                          className="w-full max-h-72 sm:max-h-96 object-cover"
                        />
                      </figure>
                    )}

                  </div>
                </>
              ) : (
                <>
                  {/* Replying To */}
                  {replyTo && (
                    <div className="flex items-center gap-3 pb-4 border-b border-[#EADCF3]">

                      <div className="size-9 rounded-full bg-[#F1E7F7] flex items-center justify-center shrink-0">
                        <span className="text-lg text-[#A56BC5]">↳</span>
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-[#B5AAB9]">
                          Replying to
                        </p>

                        <p className="text-sm font-bold text-[#965DB5] truncate">
                          {replyTo}
                        </p>
                      </div>

                    </div>
                  )}

                  <textarea
                    ref={textInput}
                    className="w-full min-h-36 sm:min-h-40 resize-none rounded-2xl p-3 sm:p-4 bg-[#FAF7FC] border border-[#EADCF3] text-[#76518F] placeholder:text-[#B5AAB9] outline-none focus:border-[#C17BCB] focus:ring-2 focus:ring-[#F1E7F7] transition-all duration-200 text-sm sm:text-base"
                    rows={4}
                    placeholder={placeholderText}
                  >
                    {body}
                  </textarea>

                  { !replyTo && post?.image && (
                    <figure className="overflow-hidden rounded-2xl">
                      <img
                        src={post?.image}
                        alt={post?.body}
                        className="w-full max-h-72 sm:max-h-96 object-cover"
                      />
                    </figure>
                  )}

                  {isUploaded && (
                    <div className="relative group overflow-hidden rounded-2xl border border-[#EADCF3]">

                      <img
                        alt="AI Builders community"
                        className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none"
                        loading="lazy"
                        src={isUploaded}
                      />

                      <IoMdCloseCircle
                        onClick={() => handleRemoveImage?.()}
                        className="absolute top-3 right-3 text-3xl cursor-pointer text-white bg-black/50 rounded-full hover:text-[#D995C7] transition-colors"
                      />

                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-linear-to-t from-black/50 to-transparent">
                        <p className="text-white text-xs font-medium">
                          Image Preview
                        </p>
                      </div>

                    </div>
                  )}
                </>
              )}

            </Modal.Body>

            {/* Footer */}
            <Modal.Footer className="px-4 sm:px-7 py-4 sm:py-5 border-t border-[#EADCF3] bg-white shrink-0">

              <div className="flex items-center justify-between w-full gap-3">

                {isShare && upload ? (
                  <>
                    <Button
                      onClick={() => mutate()}
                      className="w-fit rounded-xl bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] text-white font-semibold px-5 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-base hover:brightness-95 active:scale-95 transition-all duration-200"
                      slot="close"
                    >
                      {buttonType}
                    </Button>
                  </>
                ) : (
                  <>
                    <label
                      htmlFor="image"
                      className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#F1E7F7] text-[#965DB5] hover:bg-[#EADCF3] transition-colors duration-200 cursor-pointer"
                    >

                      <IoImages className="text-xl" />

                      <span className="text-xs sm:text-sm font-semibold">
                        Add Photo
                      </span>

                      <input
                        ref={imageInput}
                        onChange={handleImagePreview}
                        hidden
                        type="file"
                        id="image"
                      />

                    </label>

                    <Button
                      onClick={() => mutate()}
                      className="w-fit rounded-xl bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] text-white font-semibold px-5 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-base hover:brightness-95 active:scale-95 transition-all duration-200"
                      slot="close"
                    >
                      {buttonType}
                    </Button>
                  </>
                )}

              </div>

            </Modal.Footer>

          </Modal.Dialog>
        </Modal.Container>

      </Modal.Backdrop>
    </Modal>
  </>
);
}
