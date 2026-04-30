


import { Duration } from "./Duration.js";

/**
 * This class handles a single race result for a participant and sport type
 */
export class RaceResult {

  /**
   * The ID of the participant
   * @type {string}
   */
  participant_id;

  /**
   * The sport type 
   * @type {string}
   */
  sport;

  /**
   * The race time as a Duration object
   * @type {Duration}
   */
  time;

  /**
   * List of all race results
   * @type {RaceResult[]}
   */
  static results = [];

  /**
   * Creates a new RaceResult object
   * @param {string} participant_id - ID of the participant
   * @param {string} sport - Type of sport
   * @param {Duration} time - Duration of the race
   */
  constructor(participant_id, sport, time) {
    this.participant_id = participant_id;
    this.sport = sport;
    this.time = time;

    // Add this result to the list
    RaceResult.results.push(this);
  }
}