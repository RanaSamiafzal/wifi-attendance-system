# Video Controller Fix Plan

## Issues Identified

1. **Missing await on Video.findOne()** (Line 155)
   - Current: `const video = Video.findOne({...})`
   - Should be: `const video = await Video.findOne({...})`
   - This is the main cause of TypeError: video.save is not a function

2. **Incorrect validation logic** (Line 153)
   - Current: `if (mongoose.Types.ObjectId.isValid(videoId)) {`
   - Should be: `if (!mongoose.Types.ObjectId.isValid(videoId)) {`
   - Currently throws error when ID IS valid, should throw when ID is NOT valid

3. **Missing await on Video.findByIdAndUpdate()** (Line 209)
   - Current: `const video = await Video.findByIdAndUpdate(videoId)`
   - Missing await keyword

4. **Missing await on video.save()** (Line 246)
   - Current: `video.save();`
   - Should be: `await video.save();`

## Fix Plan

### Step 1: Fix getVideoById function
- Add missing `await` to `Video.findOne()`
- Fix validation logic from `isValidObjectId` to `!isValidObjectId`
- Ensure proper error handling for video not found

### Step 2: Fix updateVideo function
- Add missing `await` to `Video.findByIdAndUpdate()`
- Ensure proper video exists check

### Step 3: Fix togglePublishStatus function
- Add missing `await` to `video.save()`
- Ensure proper error handling

### Step 4: Test all video controller functions
- Verify all database operations are properly awaited
- Ensure error handling works correctly

## Expected Outcome
- No more TypeError: video.save is not a function
- Proper validation of video IDs
- All database operations properly awaited
- Better error handling throughout the controller
